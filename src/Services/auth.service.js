import { supabase } from "../supabaseClient";

class AuthService {
    async register({ email, password, name, contact }) {
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
            });

            if (error) throw error;

            const userId = data.user?.id;

            const { error: profileError } = await supabase.from("user").insert([
                {
                    id: userId,
                    name,
                    email,
                    mobile_number: contact,
                },
            ]);

            if (profileError) throw profileError;

            return {
                success: true,
                message: "Registration successful!",
            };
        } catch (error) {
            console.error("Registration error:", error);
            return {
                success: false,
                message: error.message || "Registration failed. Please try again.",
            };
        }
    }

    async login({ email, password }) {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;

            const userId = data.user?.id;

            const { data: userProfile, error: profileError } = await supabase
                .from("user")
                .select("id, name, email, mobile_number")
                .eq("id", userId)
                .single();

            if (profileError) throw profileError;

            return {
                success: true,
                data: userProfile,
                message: "Login successful!",
            };
        } catch (error) {
            console.error("Login error:", error);
            return {
                success: false,
                message: error.message || "Login failed. Please try again.",
            };
        }
    }

    async signOut() {
        try {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;
            return { success: true, message: "Signed out successfully!" };
        } catch (error) {
            console.error("Sign-out error:", error);
            return { success: false, message: error.message };
        }
    }
}
export const handleGoogleAuth = async () => {
    try {
        // Step 1: Sign in with Google
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: "google",
        });

        if (error) throw error;
    } catch (error) {
        console.error("Google Authentication Error:", error);
    }
};
export const authService = new AuthService();
