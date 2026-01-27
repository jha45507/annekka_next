import toast from "react-hot-toast";
import { authApi } from "./apiRequest";
import RAZORPAY_KEY_ID from "./RAZORPAY_KEY";


// handlePayment Function
export const makePayment = async (paymentData: any) => {
    try {
        const { data } = await authApi.post("/payment/create-order", { ...paymentData, site: "annekaa" })       //  //We are passing the site bcz on backend we have two instance of razorpay. one for annekaa one for chaardham. based on site we can select the correct one. Also while saving the payment in DB we can pass the site so that we can differentiate which payment belogs to which site.

        const res = await handlePaymentVerify(data?.data)
        return res;
    } catch (error) {
        console.log(error);
    }
}


const handlePaymentVerify = async (data: any) => {

    //We are sure that we will get the user in localstoreage. bcz if the user is not logged in then this payment function will not be called.
    let user = localStorage.getItem("user") as any;

    if (user) {
        user = JSON.parse(user)
    }




    return new Promise((resolve, reject) => {

        const options = {
            key: RAZORPAY_KEY_ID,
            amount: data.amount,
            currency: data.currency,
            name: "Dhanya Hospitality Pvt Ltd",
            description: "This is chaar Dham payment, In test mode.",
            order_id: data.id,

            handler: async (response: any) => {
                // console.log("response", response);

                try {
                    const paymentsDetails = {
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_signature: response.razorpay_signature,
                    }

                    const { data } = await authApi.post("/payment/verify-payment", { ...paymentsDetails, site: "annekaa" })
                    console.log(data)
                    if (data.success) {
                        // toast.success(data.message);
                        resolve({
                            status: true,
                            ...paymentsDetails
                        });  // Payment success
                    } else {
                        // toast.error(verifyData.message || "Payment verification failed");
                        resolve({ status: false }); // Payment verification failed
                    }
                } catch (error) {
                    console.log(error);
                    resolve({ status: false }); // Payment failed due to error
                }
            },
            image: "/logo/icon.png",
            prefill: {
                name: user?.name,
                email: user?.email,
                contact: user?.phone
            },
            theme: {
                color: "#a12c2fff"
            },
            config: {
                display: {
                    hide: [
                        {
                            method: 'paylater'
                        },
                        {
                            method: 'wallet'
                        }
                    ],
                    preferences: {
                        show_default_blocks: true,
                    },
                },
            }
        };

        const rzp1 = new (window as any).Razorpay(options);
        rzp1.open();

        rzp1.on('payment.failed', function (response: any) {
            // alert(response.error.code);
            // alert(response.error.description);
            // alert(response.error.source);
            // alert(response.error.step);
            // alert(response.error.reason);
            // alert(response.error.metadata.order_id);
            // alert(response.error.metadata.payment_id);
            resolve({ status: false }); // Payment failed
        });
    });
};


// =======================================================



export const handlePayment = async (paymentData: any, bookingData: any,callbackUrl: any) => {
    try {

        console.log(paymentData)
        //We are sure that we will get the user in localstoreage. bcz if the user is not logged in then this payment function will not be called.
        let user = localStorage.getItem("user") as any;
        if (user) {
            user = JSON.parse(user)
        }

        // Request your backend to create a Razorpay order
        const { data } = await authApi.post("/payment/create-order", { ...paymentData,bookingData,site: "annekaa" })       //  //We are passing the site bcz on backend we have two instance of razorpay. one for annekaa one for chaardham. based on site we can select the correct one. Also while saving the payment in DB we can pass the site so that we can differentiate which payment belogs to which site.

    

        const order = data?.data;
    
    
        const keyId = RAZORPAY_KEY_ID;

        // Dynamically create and submit the form
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = 'https://api.razorpay.com/v1/checkout/embedded';

        // Create and append hidden input fields
        const hiddenFields = [
            { name: 'key_id', value: keyId, },
            { name: 'amount', value: order.amount },
            { name: 'order_id', value: order.id },
            { name: 'name', value: "Dhanya Hospitality Pvt Ltd"},
            { name: 'description', value: 'Associated with Chaar Dham' },
            { name: 'image', value: '/logo/faviconTransparent.png' },           //Pass the full url 
            { name: 'prefill[name]', value: user?.name },
            { name: 'prefill[contact]', value: user?.phone },
            { name: 'prefill[email]', value: user?.email },
            // { name: 'notes[address]', value: 'L-16, The Business Centre, 61 Wellfield Road, New Delhi - 110001' },
            { name: 'callback_url', value: `${callbackUrl}?orderId=${order.id}&site=annekaa` },
            // { name: 'cancel_url', value: 'https://example.com/payment-cancel' }   //Optional
        ];

        hiddenFields.forEach(fieldData => {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = fieldData.name;
            input.value = fieldData.value;
            form.appendChild(input);
        });

        document.body.appendChild(form);  // Append form to the body
        form.submit();  // Submit the form

    } catch (error) {
        console.error('Payment failed', error);
    }
}