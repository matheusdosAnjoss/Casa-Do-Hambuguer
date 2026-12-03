import { ShoppingBag } from "lucide-react";
import type { ProductType } from "../types/Product";
import { formatterPrice } from "../utils/formatterPrice";
import { UserContext } from "../contexts/UserContext";
import { useContext } from "react";

export const Product = ({
  id,
  name,
  description,
  price,
  img,
  category,
}: ProductType) => {
  const { user } = useContext(UserContext);

  return (
    <div className="">
      <div className="flex gap-2">
        <img
          src={`./${img}`}
          className="h-[83px] w-[100px] md:h-[166px] md:w-[200px]"
        />

        <div className="flex w-full flex-col">
          <div className="flex items-center justify-between">
            <p className="mg:text-lg text-sm font-bold uppercase">{name}</p>
            {user?.admin && (
              <div
                className="flex cursor-pointer items-center rounded-md border-1 px-2 text-xs text-red-500 uppercase"
                onClick={() => alert(id)}
              >
                Deletar
              </div>
            )}
          </div>

          <p className="md:text-md flex-1 text-xs text-[#848484]">
            {description}
          </p>
          <div className="flex items-center justify-end gap-2">
            <p className="text-sm text-[#F2DAAC]">{formatterPrice(price)}</p>
            <ShoppingBag size={18} className="cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
};

