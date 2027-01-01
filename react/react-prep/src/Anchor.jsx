export default function Anchor(){

    function handleEvent(e){
        e.preventDefault();// default navigation blocked 
        console.log("Navigation Blocked");
    }

    return(
        <>
        <button onClick={
            e => handleEvent(e)
            }>
                <a href="/home">Click me to get to home</a>
        </button>
        
        </>
    );
}