const Title = ({ title, subTitle, align = 'center', light = false }) => {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'}`}>
      <h2 className={`text-3xl md:text-4xl font-bold tracking-tight ${light ? 'text-white' : 'text-navy-950'}`}>
        {title}
      </h2>
      {subTitle && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-gray-300' : 'text-text-secondary'}`}>
          {subTitle}
        </p>
      )}
    </div>
  )
}

export default Title
