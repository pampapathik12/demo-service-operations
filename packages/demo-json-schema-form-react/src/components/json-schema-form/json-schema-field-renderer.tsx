import {
  Controller,
  useFieldArray,
  useFormContext,
  type FieldArrayPath,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import type { JSONSchema, JSONSchemaFieldProps } from "../../types";

import { getJSONSchemaFieldComponent } from "../../fields";

import {
  getJSONSchemaWidget,
  isJSONSchemaFieldVisible,
  resolveJSONSchemaFieldType,
} from "../../lib";

function getSchemaTypes(schema: JSONSchema): string[] {
  if (Array.isArray(schema.type)) {
    return schema.type;
  }

  return schema.type ? [schema.type] : [];
}

function getDefaultArrayItem(schema: JSONSchema): unknown {
  if (schema.default !== undefined) return schema.default;
  if (schema.const !== undefined) return schema.const;

  if (schema.enum?.length) {
    return schema.enum[0];
  }

  const types = getSchemaTypes(schema);

  if (types.includes("object")) return {};
  if (types.includes("array")) return [];
  if (types.includes("boolean")) return false;
  if (types.includes("number") || types.includes("integer")) return 0;
  if (types.includes("string")) return "";

  return null;
}

function isObjectSchema(schema: JSONSchema): boolean {
  return getSchemaTypes(schema).includes("object");
}

function CustomWidgetRenderer(
  props: JSONSchemaFieldProps & { widgetName: string },
) {
  const form = useFormContext<FieldValues>();

  const WidgetComponent = getJSONSchemaWidget(props.widgetName);

  if (!WidgetComponent) {
    return (
      <div role="alert">
        Custom widget "{props.widgetName}" is not registered.
      </div>
    );
  }

  return (
    <Controller
      name={props.name as FieldPath<FieldValues>}
      control={form.control}
      render={({ field, fieldState }) => (
        <WidgetComponent
          {...props}
          value={field.value}
          error={fieldState.error?.message}
          onChange={field.onChange}
          onBlur={field.onBlur}
        />
      )}
    />
  );
}

function ObjectArrayFieldRenderer(props: JSONSchemaFieldProps) {
  const form = useFormContext<FieldValues>();
  const itemSchema = props.schema.items as JSONSchema;

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: props.name as FieldArrayPath<FieldValues>,
  });

  const minimumItems = props.schema.minItems ?? 0;
  const maximumItems = props.schema.maxItems ?? Infinity;

  const canRemove = fields.length > minimumItems;
  const canAdd = fields.length < maximumItems;

  return (
    <fieldset disabled={props.disabled} className="json-schema-array-field">
      <legend>
        {props.schema.title ?? props.name}
        {props.required ? " *" : ""}
      </legend>

      {props.schema.description ? <p>{props.schema.description}</p> : null}

      {fields.map((item, index) => {
        const itemName = `${props.name}.${index}`;

        return (
          <div key={item.id} className="json-schema-array-item">
            <JSONSchemaFieldRenderer
              name={itemName}
              schema={itemSchema}
              formValues={form.watch()}
              disabled={props.disabled}
              readOnly={props.readOnly}
            />

            <button
              type="button"
              disabled={props.disabled || props.readOnly || !canRemove}
              onClick={() => remove(index)}
              aria-label={`Remove ${props.name} item ${index + 1}`}
            >
              Remove
            </button>
          </div>
        );
      })}

      <button
        type="button"
        disabled={props.disabled || props.readOnly || !canAdd}
        onClick={() => append(getDefaultArrayItem(itemSchema) as never)}
      >
        Add item
      </button>

      {props.error ? <p role="alert">{props.error}</p> : null}
    </fieldset>
  );
}

function PrimitiveArrayFieldRenderer(props: JSONSchemaFieldProps) {
  const form = useFormContext<FieldValues>();
  const itemSchema = props.schema.items as JSONSchema;
  const itemTypes = getSchemaTypes(itemSchema);

  const isBoolean = itemTypes.includes("boolean");
  const isNumber =
    itemTypes.includes("number") || itemTypes.includes("integer");

  const minimumItems = props.schema.minItems ?? 0;
  const maximumItems = props.schema.maxItems ?? Infinity;

  return (
    <Controller
      name={props.name as FieldPath<FieldValues>}
      control={form.control}
      render={({ field, fieldState }) => {
        const values: unknown[] = Array.isArray(field.value) ? field.value : [];

        const canAdd = values.length < maximumItems;
        const canRemove = values.length > minimumItems;

        function updateItem(index: number, value: unknown) {
          const nextValues = [...values];
          nextValues[index] = value;
          field.onChange(nextValues);
        }

        function addItem() {
          if (!canAdd) return;

          field.onChange([...values, getDefaultArrayItem(itemSchema)]);
        }

        function removeItem(index: number) {
          if (!canRemove) return;

          field.onChange(values.filter((_, itemIndex) => itemIndex !== index));
        }

        return (
          <fieldset
            disabled={props.disabled}
            className="json-schema-array-field"
          >
            <legend>
              {props.schema.title ?? props.name}
              {props.required ? " *" : ""}
            </legend>

            {props.schema.description ? (
              <p>{props.schema.description}</p>
            ) : null}

            {values.map((value, index) => {
              const inputId = `${props.name}-${index}`;

              return (
                <div key={inputId} className="json-schema-array-item">
                  {isBoolean ? (
                    <label htmlFor={inputId}>
                      <input
                        id={inputId}
                        type="checkbox"
                        checked={value === true}
                        disabled={props.disabled || props.readOnly}
                        onChange={(event) =>
                          updateItem(index, event.target.checked)
                        }
                      />
                      {`Item ${index + 1}`}
                    </label>
                  ) : itemSchema.enum?.length ? (
                    <select
                      id={inputId}
                      value={String(value ?? "")}
                      disabled={props.disabled || props.readOnly}
                      onChange={(event) => {
                        const selected = itemSchema.enum?.find(
                          (option) => String(option) === event.target.value,
                        );

                        updateItem(index, selected);
                      }}
                    >
                      <option value="">Select an option</option>
                      {itemSchema.enum.map((option, optionIndex) => (
                        <option
                          key={`${String(option)}-${optionIndex}`}
                          value={String(option)}
                        >
                          {String(option)}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={inputId}
                      type={isNumber ? "number" : "text"}
                      value={
                        value === null || value === undefined
                          ? ""
                          : String(value)
                      }
                      min={isNumber ? itemSchema.minimum : undefined}
                      max={isNumber ? itemSchema.maximum : undefined}
                      minLength={!isNumber ? itemSchema.minLength : undefined}
                      maxLength={!isNumber ? itemSchema.maxLength : undefined}
                      disabled={props.disabled || props.readOnly}
                      onChange={(event) => {
                        const inputValue = event.target.value;

                        updateItem(
                          index,
                          isNumber
                            ? inputValue === ""
                              ? ""
                              : Number(inputValue)
                            : inputValue,
                        );
                      }}
                      aria-label={`${props.name} item ${index + 1}`}
                    />
                  )}

                  <button
                    type="button"
                    disabled={props.disabled || props.readOnly || !canRemove}
                    onClick={() => removeItem(index)}
                    aria-label={`Remove ${props.name} item ${index + 1}`}
                  >
                    Remove
                  </button>
                </div>
              );
            })}

            <button
              type="button"
              disabled={props.disabled || props.readOnly || !canAdd}
              onClick={addItem}
            >
              Add item
            </button>

            {fieldState.error?.message ? (
              <p role="alert">{fieldState.error.message}</p>
            ) : null}
          </fieldset>
        );
      }}
    />
  );
}

function ArrayFieldRenderer(props: JSONSchemaFieldProps) {
  const itemSchema = props.schema.items;

  if (!itemSchema || Array.isArray(itemSchema)) {
    return (
      <div role="alert">
        Array field "{props.name}" requires a single item schema. Tuple arrays
        are not supported yet.
      </div>
    );
  }

  if (isObjectSchema(itemSchema)) {
    return <ObjectArrayFieldRenderer {...props} />;
  }

  const itemTypes = getSchemaTypes(itemSchema);
  const isSupportedPrimitive = itemTypes.some((type) =>
    ["string", "number", "integer", "boolean"].includes(type),
  );

  if (!isSupportedPrimitive) {
    return (
      <div role="alert">
        Array field "{props.name}" has an unsupported item type. Supported types
        are string, number, integer, boolean, and object.
      </div>
    );
  }

  return <PrimitiveArrayFieldRenderer {...props} />;
}

export function JSONSchemaFieldRenderer(props: JSONSchemaFieldProps) {
  const form = useFormContext<FieldValues>();

  const isVisible = isJSONSchemaFieldVisible(props.schema, props.formValues);

  if (!isVisible) {
    return null;
  }

  const customWidgetName = props.schema["x-widget"];

  if (customWidgetName !== undefined) {
    if (typeof customWidgetName !== "string" || !customWidgetName.trim()) {
      return (
        <div role="alert">
          The x-widget property for "{props.name}" must be a non-empty string.
        </div>
      );
    }

    return <CustomWidgetRenderer {...props} widgetName={customWidgetName} />;
  }

  const fieldType = resolveJSONSchemaFieldType(props.schema);

  if (!fieldType) {
    return (
      <div role="alert">
        Unsupported JSON Schema field type for "{props.name}".
      </div>
    );
  }

  if (fieldType === "object") {
    const properties = Object.entries(props.schema.properties ?? {});

    const requiredProperties = props.schema.required ?? [];

    return (
      <fieldset disabled={props.disabled} className="json-schema-object-field">
        <legend>
          {props.schema.title ?? props.name}
          {props.required ? " *" : ""}
        </legend>

        {props.schema.description ? <p>{props.schema.description}</p> : null}

        {properties.map(([propertyName, propertySchema]) => {
          const fieldName = `${props.name}.${propertyName}`;

          return (
            <JSONSchemaFieldRenderer
              key={propertyName}
              name={fieldName}
              schema={propertySchema}
              formValues={props.formValues}
              required={requiredProperties.includes(propertyName)}
              disabled={props.disabled}
              readOnly={props.readOnly}
            />
          );
        })}
      </fieldset>
    );
  }

  if (fieldType === "array") {
    return <ArrayFieldRenderer {...props} />;
  }

  const FieldComponent = getJSONSchemaFieldComponent(fieldType);

  if (!FieldComponent) {
    return (
      <div role="alert">
        The "{fieldType}" field component is not implemented yet for "
        {props.name}".
      </div>
    );
  }

  return (
    <Controller
      name={props.name as FieldPath<FieldValues>}
      control={form.control}
      render={({ field, fieldState }) => (
        <FieldComponent
          {...props}
          value={field.value}
          error={fieldState.error?.message}
          onChange={field.onChange}
          onBlur={field.onBlur}
        />
      )}
    />
  );
}
