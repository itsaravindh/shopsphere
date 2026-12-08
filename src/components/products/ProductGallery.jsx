import { useState } from 'react'
import SafeImage from '../common/SafeImage'

export default function ProductGallery({ product }) {
  const images = product.images?.length ? product.images : [product.thumbnail]
  const [selected, setSelected] = useState(0)

  return (
    <div className="min-w-0">
      <div className="card aspect-square overflow-hidden bg-slate-50">
        <SafeImage
          src={images[selected]}
          alt={product.title}
          loading="eager"
          className="h-full w-full p-6 transition duration-500 hover:scale-110"
        />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex gap-3 overflow-x-auto p-1">
          {images.map((image, index) => (
            <li key={image} className="shrink-0">
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-label={`Show image ${index + 1}`}
                aria-pressed={index === selected}
                className={`size-20 overflow-hidden rounded-xl border-2 bg-slate-50 ${
                  index === selected ? 'border-indigo-600' : 'border-transparent'
                }`}
              >
                <SafeImage src={image} alt="" className="h-full w-full p-1" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
