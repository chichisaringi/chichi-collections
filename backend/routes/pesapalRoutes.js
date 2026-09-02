import express from 'express'
import axios from 'axios'

const router= express.Router()

const PESAPAL_BASE=process.env.PESAPAL_ENV ==='production'
   ? 'https://pay.pesapal.com/v3'
   : 'https://cybqa.pesapal.com/pesapalv3'

// access token to be imprisoned(from website to the pesapal)
const getToken =async () => {
    const res= await axios.post(`${PESAPAL_BASE}/api/Auuth/RequestToken`,{
        consumer_key: process.env.PESAPAL_CONSUMER_KEY,
        consumer_secret: process.env.PESAPAL_CONSUMER_SECRET
    }, {
        headers:{ 'Content-Type': 'application/json', 'Accept': 'application/json'}

    })
    return res.data.token
}

//register instant payment notification(hey they got money flowing in your acct)
const getIpnId= async (token) => {
    const res= await axios.post(`${PESAPAL_BASE}/api/URLSetup/RegisterIPN`,{
        url: 'https://chichicollections.com/api/pesapal/ipn',
        ipn_notification_type: 'GET'
    }, {
        headers: {
            'Authorization':`Bearer ${token}` ,
            'Content-Type': 'appliaction/json',
            'Accept':'application/json'
        }
    })
    return res.data.ipn_id
}

//mom you got an order!
router.post('/submit-order', async (req,res) => {
    try {
        const { amount, phone,email,firstName,lastName,orderId } =req.body
        const token = await getToken()
        const ipn_id= await getIpnId(token)
        
        const response =await axios.post(`${PESAPAL_BASE}/api/Transactions/SubmitOrderRequest`, {
            id: orderId,
            currency: 'KES',
            amount: amount,
            description: ' chichi collections order',
            callbackPurl:'http://localhost:5173/account',
            notification_id:ipn_id,
            billing_address: {
                phone_number: phone,
                email_address:email,
                first_name: firstName,
                last_name:lastName
            } 

            
        }, {
            headers: {
                'Authorization':`Bearer ${token}`,
                'Content-Type':'appliaction/json',
                'Accept':'application/json'
            }
        })

        res.json({ redirect_url: response.data.redirect_url })
    } catch (err) {
        console.error(err?.response?.data || err.message)
        res.status(500).json({message: err.message})

    }
})

//where my ipn at?gotta listen
router.get('ipn',async (req,res) => {
    try {
        const {orderTRackingId} =req.query
        const token = await getToken()

        const response = await axios.get(
            `${PESAPAL_BASE}/api/Transactions/GetTransactionStatus?orderTrackingId=${orderTrackingId}`,
            {
                headers: {
                    'Authorization':`Bearer ${token}`,
                    'Accept': 'application/json'
                }
            }
        )

        const status =response.data.payment_status_description
        if (status ==='Completed') {
            console.log("payment confirmed for order:", orderTrackingId)
        }

        res.sendStatus(200)
    } catch (err) {
        res.sendStatus(500)
    }

})
export default router
