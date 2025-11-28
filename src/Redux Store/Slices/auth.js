import { createSlice } from "@reduxjs/toolkit";

import { supabase } from "../../supabaseClient";

const initialState = {
    isAuthenticated: false,
    user: JSON.parse(localStorage.getItem("user_data")) || {},
};

export const authSlice = createSlice({
    name: "auth",
    initialState,
    phoneRequired: false,
    toastMessage: null,
    reducers: {
        logout: state => {
            sessionStorage.clear();

            localStorage.removeItem("user_data");

            return {
                ...state,
                isAuthenticated: false,
                user: null,
            };
        },

        setTokens: (_, action) => {
            const { access_token, refresh_token } = action.payload;
            sessionStorage.setItem("access_token", access_token);
            sessionStorage.setItem("refresh_token", refresh_token);
        },

        removeTokens: () => {
            sessionStorage.removeItem("access_token");
            sessionStorage.removeItem("refresh_token");
        },

        setUserData: (state, action) => {
            state.isAuthenticated = true;
            state.user = action.payload;
            localStorage.setItem("user_data", JSON.stringify(action.payload));
        },
        setPhoneRequired: (state, action) => {
            state.phoneRequired = action.payload;
        },
        setToastMessage: (state, action) => {
            state.toastMessage = action.payload;
        },

        clearToastMessage: state => {
            state.toastMessage = null;
        },
    },
});
export const fetchUser = () => async dispatch => {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError) {
        return;
    }

    const user = userData.user;
    if (!user) return; // Exit if no user is found

    // Fetch user data from the database
    const { data: existingUser, error: fetchError } = await supabase
        .from("user")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

    if (fetchError && fetchError.code !== "PGRST116") {
        console.error("Error checking user in DB:", fetchError);
        return;
    }

    // If user doesn't exist (new Google/OAuth user), create a new record
    if (!existingUser) {
        const { error: insertError } = await supabase.from("user").insert([
            {
                id: user.id,
                email: user.email,
                name: user.user_metadata?.full_name || user.email?.split("@")[0],
                mobile_number: null, // Will be added later if needed
            },
        ]);

        if (insertError) {
            console.error("Error creating user in DB:", insertError);
            return;
        }

        // Fetch the newly created user
        const { data: newUser, error: newUserError } = await supabase
            .from("user")
            .select("*")
            .eq("id", user.id)
            .single();

        if (newUserError) {
            console.error("Error fetching new user:", newUserError);
            return;
        }

        dispatch(setUserData(newUser)); // Dispatch new user data to Redux

        // If the user has no phone number, prompt them to add one
        if (!newUser?.mobile_number) {
            dispatch(setPhoneRequired(true));
        }

        return;
    }

    dispatch(setUserData(existingUser)); // Dispatch existing user data from DB

    // If the user has no phone number, prompt them to add one
    if (!existingUser?.mobile_number) {
        dispatch(setPhoneRequired(true));
    }
};

export const {
    logout,
    setTokens,
    removeTokens,
    setUserData,
    setPhoneRequired,
    setToastMessage,
    clearToastMessage,
    updateUser,
} = authSlice.actions;
export default authSlice.reducer;
