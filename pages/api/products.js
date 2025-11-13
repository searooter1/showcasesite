export default async function handler(req, res) {

    //ENV
    const SPACE = process.env.CONTENTFUL_SPACE_ID;
    const CDA_TOKEN = process.env.CONTENTFUL_ACCESS_TOKEN;
    const CMA_TOKEN = process.env.CONTENTFUL_MANAGEMENT_TOKEN;
    const ENV = 'master';

    //Get products from contentful
    if(method === 'GET') {
        try {

            console.log("Fetching contentful products starting");

            const response = await fetch(
                `https://cdn.contentful.com/spaces/${SPACE}/environment/${ENV}/entries`,
                {
                    headers: {
                        Authorization: `Bearer ${CDA_TOKEN}`,
                    }
                }
            )

            if(!response.ok) {
                throw new Error(`Failed to fetch products from Contentful: ` + response.status);
            }

            const data = await response.json();
            const products = (data.items || []).map((item) => ({


                id: item.sys.id,
                title: item.fields.title,
                author: item.fields.author,
                description: item.fields.description,
                image: item.fields.image?.fields?.file?.url || null ,
            }));

            console.log("Fetching contentful products success");
            return res.status(200).json(products);

        } catch(error) {
            return res.status(500).json({error: "Failed to fetch products: " + error.message});
        }
    }

}