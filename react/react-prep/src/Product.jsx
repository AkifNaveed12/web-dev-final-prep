export default function Product({name, price, inStock, test="student"}){
    return (
        <>
        <h3>{!inStock ? "Out of Stock" : 
        <div>
            <h1>{name}</h1>
            <h2>{price}</h2>
            <h3>{test}</h3>
        </div>
        }</h3>
        </>
        
    );
}