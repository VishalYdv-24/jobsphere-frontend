export default function Select({ label, children, ...props }) {
    return(
        <div>
            <label>
                {label}
            </label>

            <select
                {...props}
                className="px-4 py-2 border rounded-lg bg-white
                focus:ring-2 focus:ring-indigo-500"

            >
                {children}
            </select>
        </div>
    )
}