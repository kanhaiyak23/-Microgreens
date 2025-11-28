import { supabase } from "../supabaseClient";

async function getProductList() {
    return new Promise(async (resolve, reject) => {
        const res = await supabase.from("product").select(`
                id, 
                title, 
                description, 
                price, 
                stock_quantity,
                product_image(image_url), 
                product_category_relation(category_id, category(id,title)),
                summary,
                sku,
                
                sale_price,
                regular_price,
                tags
                
                
            `);

        if (res?.data) {
            const products = res.data.map(product => ({
                id: product.id,
                title: product.title,
                description: product.description,
                price: product.sale_price ?? product.price,
                salePrice: product.sale_price,
                images: product.product_image?.map(img => img.image_url) || [],
                originalPrice: product.regular_price ?? product.price,
                quantity: product.stock_quantity,
                summary: product.summary,
                sku: product.sku,
                tags: product.tags || [],

                categories:
                    product.product_category_relation?.map(rel => ({
                        id: rel.category?.id,
                        name: rel.category?.title,
                    })) || [], // Handle cases where there are no categories
            }));

            console.log(products);
            resolve(products);
        } else {
            reject(res.error?.message);
        }
    });
}

async function getProductById(id) {
    return new Promise(async (resolve, reject) => {
        const res = await supabase
            .from("product")
            .select(
                `
                id, 
                title, 
                description, 
                price,
                sale_price,
                regular_price,
                summary,
                sku,
                tags,
                stock_quantity,
                product_image(image_url), 
                product_category_relation(category_id, category(id,title))
            `,
            )
            .eq("id", id)
            .single(); // Ensure only one product is returned

        if (res?.data) {
            const product = {
                id: res.data.id,
                title: res.data.title,
                description: res.data.description,
                price: res.data.sale_price ?? res.data.price,
                salePrice: res.data.sale_price,
                originalPrice: res.data.regular_price ?? res.data.price,
                images: res.data.product_image?.map(img => img.image_url) || [], // Return all images as an array
                originalPrice: res.data.price,
                quantity: res.data.stock_quantity,
                summary: res.data.summary,
                sku: res.data.sku,
                tags: res.data.tags || [],

                categories:
                    res.data.product_category_relation?.map(rel => ({
                        id: rel.category?.id,
                        name: rel.category?.title,
                    })) || [],
            };

            resolve(product);
        } else {
            reject(res.error?.message || "Product not found");
        }
    });
}

export { getProductList, getProductById };
