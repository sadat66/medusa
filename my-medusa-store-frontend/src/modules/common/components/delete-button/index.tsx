import { deleteLineItem } from "@lib/data/cart"
import { Spinner, Trash } from "@medusajs/icons"
import { clx } from "@medusajs/ui"
import { useState } from "react"

const DeleteButton = ({
  id,
  children,
  className,
}: {
  id: string
  children?: React.ReactNode
  className?: string
}) => {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async (id: string) => {
    setIsDeleting(true)
    await deleteLineItem(id).catch((err) => {
      setIsDeleting(false)
    })
  }

  return (
    <div
      className={clx(
        "flex items-center justify-between text-small-regular",
        className
      )}
    >
      <button
        className="flex gap-x-1 text-amber-700 hover:text-amber-900 cursor-pointer transition-colors duration-200 p-1 rounded hover:bg-amber-50"
        onClick={() => handleDelete(id)}
      >
        {isDeleting ? <Spinner className="animate-spin text-amber-600" /> : <Trash className="w-4 h-4" />}
        <span>{children}</span>
      </button>
    </div>
  )
}

export default DeleteButton
