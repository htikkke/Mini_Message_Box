export default function LoginPage() {
  return (
    <main>
      <h1>Welcome to Mini-Message-Box</h1>
      <p>Please,Login to your account</p>
      <p>
        Don't have an account?,
        <a>Register</a>
      </p>
      <div>
        <input type="text" placeholder="User-Name" />
        <input type="password" placeholder="Password" />
      </div>
    </main>
  );
}
