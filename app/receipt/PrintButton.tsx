


const PrintButton = ({ text }: any) => {

    const handlePrint = () => {
        if (window) {

            window.print();
        }
    };


    
    return (
        <div>
            <button className="print:hidden bg-red-600 text-white px-4 py-2 z-50 rounded-md" onClick={e => { handlePrint() }}>
                {text || "Print"}
            </button>
        </div>
    )
}

export default PrintButton;