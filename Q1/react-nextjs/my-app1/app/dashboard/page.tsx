"use client"

const dashboard= ()=>{
    async function sy(){
        console.log("Button clicked");
    }

    return (
    <h1>
            <button onClick={sy}>
                Go to Service
            </button>
       
    </h1>
    )
}
export default dashboard;   