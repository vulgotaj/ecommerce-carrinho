import { useEffect, useState, useContext, use } from 'react'
import { useParams, useNavigate } from 'react-router'
import { type ProductProps } from "../home"
import { BsCartPlus } from 'react-icons/bs'

import { api } from '../../services/api'
import { CartContext } from '../../contexts/CartContext'
import toast from 'react-hot-toast';

export function Detail() {
    const { id } = useParams()
    const [product, setProduct] = useState<ProductProps>()
    const { addItemCart } = useContext(CartContext)
    const navigate = useNavigate()

    useEffect(() => {
        async function getProduct() {
            const response = await api.get(`/products/${id}`)
            setProduct(response.data)
        }

        getProduct()
    }, [id])

    function handleAddCartItem(product: ProductProps) {
        toast.success('Produto adicionado ao carrinho!')
        addItemCart(product)

        navigate('/cart')
    }

    return (
        <div>
            {product && (
                <div className="w-full max-w-7xl mx-auto mt-50 flex items-center justify-center gap-10">
                <img
                className="rounded-lg max-h-70 mb-2"
                src= {product?.cover}
                alt= {product?.title}
                />
                <p className="font-medium mt-1 mb-2 text-xl">{product?.title}</p>

                <div className="flex gap-3 items-center">
                    <strong className="text-zinc-700/90 text-xl">
                        {product?.price.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL',
                        })}
                    </strong>
                    <button onClick={ () => handleAddCartItem(product) } className="bg-zinc-900 p-2 rounded cursor-pointer">
                        <BsCartPlus size={24} color="#FFF"/>
                    </button>
                </div>
            </div>
            )}
        </div>
    )
}