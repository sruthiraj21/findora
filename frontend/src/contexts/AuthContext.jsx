import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react'

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
    sendEmailVerification,
    onAuthStateChanged,
} from 'firebase/auth'

import {
    doc,
    setDoc,
    getDoc,
} from 'firebase/firestore'

import {
    auth,
    db,
    firebaseConfigured,
} from '../config/firebase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!firebaseConfigured) {
            setLoading(false)
            return
        }

        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (!currentUser) {
                setUser(null)
                setProfile(null)
                setLoading(false)
                return
            }

            try {
                const profileRef = doc(db, 'users', currentUser.uid)
                const profileSnapshot = await getDoc(profileRef)

                setUser(currentUser)

                if (profileSnapshot.exists()) {
                    setProfile(profileSnapshot.data())
                } else {
                    setProfile({ role: 'pending' })
                }
            } catch (error) {
                console.error('Profile loading failed:', error)
                setUser(null)
                setProfile(null)
            }

            setLoading(false)
        })

        return unsubscribe
    }, [])

    async function register(name, email, password, role, institution) {
        if (!firebaseConfigured) {
            throw new Error('Firebase is not configured.')
        }

        if (!['student', 'staff'].includes(role)) {
            throw new Error('Invalid registration role.')
        }

        const result = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        )

        await updateProfile(result.user, {
            displayName: name,
        })

        await setDoc(doc(db, 'users', result.user.uid), {
            uid: result.user.uid,
            name,
            email,
            role,
            institution,
            createdAt: new Date().toISOString(),
            status: 'active',
        })

        await sendEmailVerification(result.user)

        await signOut(auth)
    }

    async function login(email, password) {
        if (!firebaseConfigured) {
            throw new Error('Firebase is not configured.')
        }

        const result = await signInWithEmailAndPassword(
            auth,
            email,
            password
        )

        if (!result.user.emailVerified) {
            await signOut(auth)
            throw new Error(
                'Please verify your email before logging in. Check your inbox.'
            )
        }

        const profileSnapshot = await getDoc(
            doc(db, 'users', result.user.uid)
        )

        if (!profileSnapshot.exists()) {
            await signOut(auth)
            throw new Error('Your account profile could not be found.')
        }

        const userProfile = profileSnapshot.data()

        if (!['student', 'staff', 'admin'].includes(userProfile.role)) {
            await signOut(auth)
            throw new Error('Your account does not have an authorised role.')
        }

        return result.user
    }

    async function logout() {
        if (auth) {
            await signOut(auth)
        }
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                profile,
                loading,
                register,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}