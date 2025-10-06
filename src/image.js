import product from "./product"

const Image = () =>
    {console.log(product.image)
        return  <img src={product.image} alt="product" width="240" height="220"/>}
export default Image