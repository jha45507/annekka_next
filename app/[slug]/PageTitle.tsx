const PageTitle = ({pageTitle}: { pageTitle: string}) => {
  return (
    <div className='wrapper'>
         <h1 className='heading-secoundary mt-20'>{pageTitle}</h1>
    </div>
  )
}

export default PageTitle