// import Header from "../components/Header";

// import { Hamburger } from "lucide-react";
import { useEffect, useState } from "react";
import { Product } from "../components/Product";
import type { ProductType } from "../types/Product";
// import { error } from "console";

const Home = () => {
  const [category, setCategory] = useState("Hamburguer");

  const [products, setProducts] = useState<ProductType[]>([]);

  const handleChangeCategory = (nweCategory: string) => {
    setCategory(nweCategory);
  };

  const getCategotyClass = (categoryName: string) => {
    const elementoSelecionado =
      "text-md flex h-7 w-24 cursor-pointer items-center justify-center rounded-md border-1 border-[#F2DAAC] bg-[#F2DAAC] text-sm font-bold text-[#161410] md:h-9 md:w-32";

    const elementosNaoSelecionados =
      "text-md flex h-7 w-24 cursor-pointer items-center justify-center rounded-md border-1 border-[#F2DAAC] bg-[#161410] text-sm font-bold text-[#F2DAAC] hover:bg-[#F2DAAC] hover:text-[#161410] md:h-9 md:w-32";

    if (category == categoryName) {
      return elementoSelecionado;
    } else {
      return elementosNaoSelecionados;
    }
  };

  // 02:40 min AULA 79
  const getProduct = async () => {
    try {
      const response = await fetch("http://localhost:3000/get-products");

      const data = await response.json();
      // console.log(data);
      setProducts(data);
    } catch (erro) {
      //(Internal Server Error)
      console.log("Erro");
    }
  };

  const filterProduct = products.filter((product) => {
    return product.category === category;
  })


  useEffect(() => {
    getProduct();
  }, []);

  return (
    <div className="mx-auto w-full p-3 text-white md:w-[737px] md:px-0">
      <div className="my-1 flex gap-2 md:my-3">
        <div
          className={getCategotyClass("Hamburguer")}
          onClick={() => handleChangeCategory("Hamburguer")}
        >
          Hamburguer
        </div>

        <div
          className={getCategotyClass("Bebida")}
          onClick={() => handleChangeCategory("Bebida")}
        >
          Bebida
        </div>

        <div
          className={getCategotyClass("Porção")}
          onClick={() => handleChangeCategory("Porção")}
        >
          Porção
        </div>
      </div>

      <p className="mt-2 mb-2 font-bold text-[#F2DAAC] uppercase">{category}</p>
      <div className="flex flex-col gap-2 md:gap-4">
        {filterProduct.map((product) => (
          <Product
            id={product.id}
            description={product.description}
            img={product.img}
            name={product.name}
            price={product.price}
            category={product.category}
            key={product.id}
            setProducts={setProducts}
          />
        ))}
        {filterProduct.length === 0 && <p>Não há produtos desta categoria!</p>} 
      </div>
    </div>
  );
};

export default Home;
