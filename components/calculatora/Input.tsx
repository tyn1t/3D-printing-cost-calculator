
'use client';

interface InputProps {
    label: string;
    value: string;
    placeholder?: string;
    onChange: (value: string) => void;
    required?: boolean;
    min?: number;
    step?: number | string;
    error?: string;
}

export default function Input({
    label,
    value,
    placeholder,
    onChange,
    required = false,
    min = 0,
    step = "any",
    error
}: InputProps) {

    return (
        <div className="flex flex-col gap-1">

            <label className="font-normal text-sm text-gray-700">
                {label}

                {required && (
                    <span className="text-red-500 ml-1">*</span>
                )}
            </label>

            <input
                type="number"
                min={min}
                step={step}
                required={required}
                value={value}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
                className={`
                    border rounded-md p-1 outline-none
                    focus:ring-2
                    ${error
                        ? "border-red-500 focus:ring-red-300"
                        : "border-gray-300 focus:ring-blue-500"
                    }
                `}
            />

            {error && (
                <span className="text-sm text-red-500">
                    {error}
                </span>
            )}

        </div>
    );
}
