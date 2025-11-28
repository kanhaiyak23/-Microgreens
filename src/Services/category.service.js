import { supabase } from "../supabaseClient";

async function getCategoryList() {
    return new Promise(async (resolve, reject) => {
        const res = await supabase.from("category").select("*");
        if (res?.data) {
            resolve(res.data);
        } else {
            reject(res.error.message);
        }
    });
}

export { getCategoryList };
