export default function Input({ label, ...props }){
    return(
        <div className="flex flex-col gap-1">
            <label>{label}</label>
            <input
                {...props}
                className="px-4 py-2 border rounded-lg outline-none
                focus:ring-2 focus:ring-indigo-500"
            />
        </div>
    )
}