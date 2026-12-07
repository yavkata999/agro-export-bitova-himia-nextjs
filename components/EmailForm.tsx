import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
import { useEmailForm } from '@/hooks/useEmailForm';
import FormAlert from '@/components/FormAlert';
import styles from '@/styles/Form.module.css';

interface EmailFormProps {
    /** Sent as the hidden "form_type" field so the email says which form it came from. */
    formType: string;
    submitLabel: string;
    children: ReactNode;
}

/** A form that is delivered by EmailJS. Put <Field> elements inside it. */
export default function EmailForm({ formType, submitLabel, children }: EmailFormProps) {
    const { handleSubmit, isLoading, isSuccess, error } = useEmailForm();

    return (
        <>
            <FormAlert isSuccess={isSuccess} error={error} />
            <form onSubmit={handleSubmit} className={styles.form}>
                <input type="hidden" name="form_type" value={formType} />
                <fieldset className={styles.fieldset} disabled={isLoading}>
                    {children}
                </fieldset>
                <button type="submit" className={styles.submitBtn} disabled={isLoading}>
                    {isLoading ? 'Изпращане...' : submitLabel}
                </button>
            </form>
        </>
    );
}

type FieldProps = { name: string; label: string } & (
    | ({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
    | ({ multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>)
);

/** A labelled input. The field name is also its id. A required field gets " *" after its label. */
export function Field({ name, label, multiline, ...rest }: FieldProps) {
    return (
        <div className={styles.formGroup}>
            <label htmlFor={name}>{label}{rest.required && ' *'}</label>
            {multiline
                ? <textarea id={name} name={name} {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} />
                : <input id={name} name={name} type="text" {...(rest as InputHTMLAttributes<HTMLInputElement>)} />}
        </div>
    );
}
