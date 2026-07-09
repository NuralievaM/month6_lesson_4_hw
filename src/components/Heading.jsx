import { Link } from "react-router-dom"

const Heading = ({ title }) => {
  const isHome = title === "Главная"

  return (
    <div className="mb-8">
      <h1 className="mb-2 text-3xl font-bold text-gray-900">
        {title}
      </h1>

      <div className="flex items-center gap-2 text-sm text-gray-500">
        {isHome ? (
          <span>Главная</span>
        ) : (
          <>
            <Link
              to="/"
              className="transition-colors hover:text-black"
            >
              Главная
            </Link>

            <span>/</span>

            <span className="text-gray-900">{title}</span>
          </>
        )}
      </div>
    </div>
  )
}

export default Heading