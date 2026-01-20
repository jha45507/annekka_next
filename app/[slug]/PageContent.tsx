
const PageContent = ({ pageContent }: any) => {
    return (
        <section className='mt-10'>
            <div className="wrapper">
                <div className='page-content-container flex flex-col gap-5 mt-10' dangerouslySetInnerHTML={{ __html: pageContent }}></div>
            </div>
        </section>
    )
}

export default PageContent;