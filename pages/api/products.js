import {verifyToken} from "@/lib/auth";

export default async function handler(req, res) {

    //ENV
    const SPACE = process.env.CONTENTFUL_SPACE_ID;
    const CDA_TOKEN = process.env.CONTENTFUL_ACCESS_TOKEN;
    const CMA_TOKEN = process.env.CONTENTFUL_MANAGEMENT_TOKEN;
    const ENV = 'master';

    // Make sure user is authed to do any of these api req
    function requireAuth(handler) {
        return async (req, res) => {
            const token = req.cookies?.token;
            const payload = verifyToken(token);
            if (!payload) {
                return res.status(401).json({error: 'Authentication Required'});
            }
            req.user = payload;
            return handler(req, res);
        };
    }


    // Get products
    if (req.method === 'GET') {
        try {
            const url = `https://cdn.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries?content_type=post&access_token=${CDA_TOKEN}`;
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error('Failed to fetch products: ' + response.status);
            }
            const data = await response.json();
            const posts = (data.items || []).map(item => ({
                id: item.sys.id,
                title: item.fields.title,
                author: item.fields.author,
                description: item.fields.description,
                price: item.price,
                image: item.fields.image?.fields?.file?.url || null,
                sys: {version: item.sys.version},
            }));
            return res.status(200).json(posts);
        } catch (error) {
            return res.status(500).json({error: 'Failed to get products: ' + error.message});
        }
    }

    //Insert product
    if (req.method === 'POST') {
        return requireAuth(async (req, res) => {
            const {title, body, author, category, price} = req.body || {};
            if (!title || !body || !author || !category || !price) {
                return res.status(400).json({error: "Missing required fields"});
            }

            // author is email
            const finalAuthor = req.body.email;

            try {
                const createResponse = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries`,
                    {
                        method: 'POST',
                        headers: {
                            Authorization: `Bearer ${CMA_TOKEN}`,
                            'Content-Type': 'application/vnd.contentful.management.v1+json',
                            'X-Contentful-Content-Type': 'product'
                        },
                        body: JSON.stringify({
                                content_type_id: 'product',
                                fields: {
                                    title: {[LOCALE]: title},
                                    body: {[LOCALE]: body},
                                    author: {[LOCALE]: finalAuthor},
                                    category: {[LOCALE]: category},
                                    price: price
                                }
                            }
                        )
                    }
                );

                if (!createResponse.ok) {
                    const text = await createResponse.text();
                    throw new Error(`Failed to create new Product: ${createResponse.status} ${text}`);
                }

                const created = await createResponse.json();
                const entryId = created.sys.id;
                const version = created.sys.version;

                //Publish the new product
                const publishResponse = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${entryId}/published`,
                    {
                        method: 'PUT',
                        headers: {
                            Authorization: `Bearer ${CMA_TOKEN}`,
                            'X-Contentful-Version': String(version)  //required to prevent collisions
                        }
                    }
                );

                if (!publishResponse.ok) {
                    const text = await publishResponse.text();
                    throw new Error(`Failed to update entry to published: ${publishResponse.status} ${text}`);
                }

                return res.status(201).json({success: true, id: entryId});

            } catch (error) {
                console.error('ERROR creating product: ', error.message);
                return res.status(500).json({error: 'Failed to create product: ' + error.message});
            }
        })(req, res);
    }

    // Edit product
    if (req.method === 'PUT') {
        return requireAuth(async (req, res) => {
            const {id, title, body, author, category, price} = req.body || {};
            if (!id || !title || !body || !author || !category || !price) {
                return res.status(400).json({error: "Missing required fields"});
            }

            try {
                const entryResponse = await fetch(`https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${CMA_TOKEN}`,
                            'Content-Type': 'application/vnd.contentful.management.v1+json'
                        }
                    }
                );

                if (!entryResponse.ok) {
                    const errText = await entryResponse.text();
                    throw new Error(`Failed to fetch entry: ${errText}`);
                }

                const entry = await entryResponse.json();
                const currentVersion = entry.sys.version;

                //RBAC check role. You can only edit your own products & admins can edit all
                if (entry.fields.author?.[LOCALE] !== req.user.email && req.user.role !== 'admin') {
                    return res.status(403).json({error: 'Forbidden'});
                }

                const updateResponse = await fetch(`https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${id}`,
                    {
                        method: 'PUT',
                        headers: {
                            Authorization: `Bearer ${CMA_TOKEN}`,
                            'Content-Type': 'application/vnd.contentful.management.v1+json',
                            'X-Contentful-Version': String(currentVersion)
                        },
                        body: JSON.stringify({
                            fields: {
                                title: {[LOCALE]: title},
                                body: {[LOCALE]: body},
                                author: {[LOCALE]: author},
                                category: {[LOCALE]: category},
                                price: price
                            }
                        })
                    });

                if (!updateResponse.ok) {
                    const errText = await updateResponse.text();
                    throw new Error(`Failed to update product: ${errText}`);
                }

                const updated = await updateResponse.json();

                // Publish
                const publishRes = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${id}/published`,
                    {
                        method: 'PUT',
                        headers: {
                            Authorization: `Bearer ${CMA_TOKEN}`,
                            'X-Contentful-Version': String(updated.sys.version)
                        }
                    }
                );

                if (!publishRes.ok) throw new Error('Publish failed');

                res.status(204).json({success: true});

            } catch (err) {
                console.error('PUT Error: ', err.message);
                res.status(500).json({error: 'Failed to update product: ' + err.message});
            }
        })(req, res);
    }
    // Delete a product
    if (req.method === 'DELETE') {
        return requireAuth(async (req, res) => {
            const {id} = req.query
            if (!id) {
                return res.status(400).json({error: 'Id Required'});
            }

            try {
                const getResponse = await fetch(`http://localhost:3000/api/products`);
                const products = await getResponse.json();
                const product = products.find(p => p.id === id);
                if (!products) {
                    return res.status(404).json({error: 'Product Not Found'})
                }

                //RBAC you can only delete your own product & admins can delete any
                if (product.author !== req.user.email && req.user.role !== 'admin') {
                    return res.status(403).json({error: 'Forbidden'});
                }

                // remove the published version
                await fetch(`https://api.contentful.com/spaces/${ENV}/environments/${ENV}/entries/${id}/published`,
                    {
                        method: 'DELETE',
                        headers: {Authorization: `Bearer ${CMA_TOKEN}`,}
                    }
                );

                // now remove the entry completely
                await fetch(`https://api.contentful.com/spaces/${ENV}/environments/${ENV}/entries/${id}`,
                    {
                        method: 'DELETE',
                        headers: {Authorization: `Bearer ${CMA_TOKEN}`,}
                    }
                );

                res.status(204).json({success: true});

            } catch (err) {
                console.error('DELETE Error: ', err.message);
                res.status(500).json({error: 'Failed to delete product: ' + err.message});
            }

        })(req, res);
    }

    res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
    return res.status(405).json({error: 'Method Not Permitted'});
}