
type AuthParam = {
	action: "login" | "register" | null
}

export default async function AuthPage() {
	// auth page catches params "action" = login or register

	return (
		<h1>Hello, Auth page "/auth"</h1>
	)
}
