
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { formatDate } from '../../utils/dateCalculationFunction';
import { authApi,useApi } from '../../utils/apiRequest';
import { Button } from './UI-Element';

const Comment = ({ slug }: any) => {

    const url = `/comment/slug/${slug}`
    const user = useSelector((state: any) => state.user)
    const dispatch = useDispatch();
    const { data, isLoading, isError } = useApi(url)
    const [comments, setComments] = useState([])
    const [refetch, setRefetch] = useState(false);
    const [loading, setLoading] = useState(false)
    const [commentData, setCommentData] = useState({
        name: user?.name || "",
        email: user?.email || "",
        body: "",
        slug: slug
    })

    const handleDatachange = (event: any) => {
        const { value, name } = event.target;
        setCommentData({ ...commentData, [name]: value })
    }

    useEffect(()=>{
        if(user._id){
            setCommentData({
                ...commentData,
                name:user?.name,
                email:user?.email,
                
            })
        }
    },[user])

    useEffect(() => {

        if (data) {
            setComments(data?.comments)
        }

    }, [data, refetch])



    const handlePostComment = async () => {
     
        console.log(commentData)
        try {

            if (!commentData.body || !commentData.slug || !commentData.email || !commentData?.name || loading) {
                return;
            }
            setLoading(true)
            const { data } = await authApi.post("/comment", {...commentData,docModel:"AnnekaaBlog"})

            if (data.success) {
                setLoading(false)
                setCommentData({ ...commentData, body: "" });
                setRefetch(!refetch)

                dispatch(showAlert({
                    isVisiable: true,
                    type: "success",
                    msg: "Successfully posted comment. It will appear once approved.",
                  
                }))
            }
        } catch (error) {
            console.log(error);

        } finally {
            setLoading(false)
        }

    }


    // console.log(comments)
    return (
        <div className='section'>
            <section className="  antialiased ">
                <div className="">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg lg:text-2xl font-bold text-gray-900 ">
                            Comments ({comments.length})
                        </h2>
                    </div>
                    <form className="mb-8">

                        {
                            //If user is logged in then hide this name and email fields. 
                            !user?._id && (
                                <div className='flex items-center gap-5'>
                                    <input type="text" placeholder='Name' name='name' className='w-1/2 border p-2 rounded-md outline-none text-sm' value={commentData?.name} onChange={e => handleDatachange(e)} />
                                    <input type="text" placeholder='Email' name='email' className='w-1/2 border p-2 rounded-md outline-none text-sm' value={commentData?.email} onChange={e => handleDatachange(e)} />
                                </div>

                            )
                        }
                        <div className="mt-3 py-2 px-4 mb-4 bg-white rounded-lg rounded-t-lg border border-gray-200 ">
                            <label htmlFor="comment" className="sr-only">
                                Your comment
                            </label>
                            <textarea
                                id="comment"
                                rows={6}
                                className="px-0 w-full text-sm text-gray-900 border-0 focus:ring-0 focus:outline-none "
                                placeholder="Write a comment..."
                                required={true}

                                name='body'
                                value={commentData.body}
                                onChange={e => handleDatachange(e)}
                            />

                        </div>
                        <Button
                            className="inline-flex items-center py-2.5 px-4 text-xs font-medium text-center text-white bg-primary rounded-lg focus:ring-4 focus:ring-primary-200 
                            hover:bg-primary-800"
                            onClick={handlePostComment}
                            loading={loading}
                        >
                            Post comment
                        </Button>
                    </form>

                    {
                        comments?.map((comment:any, i:number) => {
                            return (
                                <article key={i} className="my-4 px-2 text-base  rounded-lg ">
                                    <footer className="flex justify-between items-center mb-2">
                                        <div className="flex items-center">
                                            <p className="inline-flex items-center mr-3 text-sm text-gray-900 font-semibold">
                                                <img
                                                    className="mr-2 w-6 h-6 rounded-full"
                                                    src="/images/icons/user1.png"
                                                    alt="Michael Gough"
                                                />
                                                {comment.name}
                                            </p>
                                            <p className="text-sm text-gray-600 ">
                                                <time dateTime="2022-02-08" title="February 8th, 2022">
                                                    {formatDate(comment.createdAt)}
                                                </time>
                                            </p>
                                        </div>
                                    </footer>
                                    <p className="text-gray-500 ">
                                        {
                                            comment.body
                                        }
                                    </p>
                                   
                                </article>
                            )
                        })

                    }



                </div>
            </section>

        </div>
    )
}

export default Comment

function showAlert(arg0: { isVisiable: boolean; type: string; msg: string; }): any {
    throw new Error('Function not implemented.');
}
