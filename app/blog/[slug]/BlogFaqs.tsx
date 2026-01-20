'use client'


import { Accordion, AccordionHeader, AccordionBody } from '@/components/common/UI-Element';
import React from 'react';

const BlogFaqs = ({ faqs }: any) => {
    const [open, setOpen] = React.useState(0);
    
    // If no FAQs are provided, don't render anything
    if (!faqs || faqs.length === 0) return null;

    
    const handleOpen = (value: any) => {
        setOpen(open === value ? -1 : value);
    };

    return (
        <div className="my-10">
            <h3 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h3>
            <div className="space-y-4">
                {faqs.map((faq: any, index: number) => (
                    <Accordion key={faq._id || index} open={open === index}>
                        <AccordionHeader 
                            onClick={() => handleOpen(index)}
                            className="text-left "
                        >
                            {faq.question}
                        </AccordionHeader>
                        <AccordionBody className="text-gray-700 ">
                            {faq.answer}
                        </AccordionBody>
                    </Accordion>
                ))}
            </div>
        </div>
    );
};

export default BlogFaqs;