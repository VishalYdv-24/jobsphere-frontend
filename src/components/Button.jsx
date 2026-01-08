export default function Button({ children, ...props }){
    return (
        <button
            {...props}
             className="w-full py-2 bg-indigo-600   text-white rounded-lg
                 font-semibold hover:bg-indigo-700 transition"
        >
            {children}
        </button>
    )
}