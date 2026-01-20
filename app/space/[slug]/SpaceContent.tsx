
const SpaceContent = ({ title, description}: any) => {
    return (
        <div className='wrapper'>
            <div className='mt-10'>
                <h1 className='heading !text-left '>{title}</h1>
                <div className='page-content-container  mt-5' dangerouslySetInnerHTML={{ __html: description }}></div>
            </div>
        </div>

    )
}

export default SpaceContent