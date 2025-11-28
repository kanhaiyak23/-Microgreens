// import { supabase } from "../supabaseClient"

// export const addressService = {
//   // Fetch all addresses for a user
//   async fetchAddresses(userId) {
//     try {
//       const { data, error } = await supabase.from("address").select("*").eq("user_id", userId)

//       if (error) throw error
//       return data
//     } catch (error) {
//       console.error("Error fetching addresses:", error)
//       throw error
//     }
//   },

//   // Add a new address
//   async addAddress(addressData) {
//     try {
//       const { data, error } = await supabase.from("address").insert(addressData).select()

//       if (error) throw error
//       return data[0]
//     } catch (error) {
//       console.error("Error adding address:", error)
//       throw error
//     }
//   },

//   // Update an existing address
//   async updateAddress(addressId, addressData) {
//     try {
//       const { data, error } = await supabase.from("address").update(addressData).eq("id", addressId).select()

//       if (error) throw error
//       return data[0]
//     } catch (error) {
//       console.error("Error updating address:", error)
//       throw error
//     }
//   },

//   // Delete an address
//   async deleteAddress(addressId) {
//     try {
//       const { error } = await supabase.from("address").delete().eq("id", addressId)

//       if (error) throw error
//       return true
//     } catch (error) {
//       console.error("Error deleting address:", error)
//       throw error
//     }
//   },
// }
