export default function Students() {
    const data = [
        {"id" : 1, "name": "Hamza"},
        {"id" : 2, "name" : "Akif"},
        {"id" : 3, "name" : "Haider"}
    ]

    function handleClick(id) {
        console.log("Id : ", id);
    }
    
    return (
        <>
        <button onClick={() => handleClick(data[0].id)}>Hamza</button>
        <button onClick={() => handleClick(data[1].id)}>Akif</button>
        <button onClick={() => handleClick(data[2].id)}>Haider</button>
        </>
    );
}