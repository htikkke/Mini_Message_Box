export default function RegisterPage() {
  return (
    <main>
      <div>
        <h1>Mini-Message-Box</h1>
        <p>Register your information for your account</p>
        <form>
          <div>
            <label>Username</label>
            <input type="text" placeholder="Enter your Username" />
          </div>
          <div>
            <label>Email</label>
            <input type="email" placeholder="Enter your Email" />
          </div>
          <div>
            <label>Password</label>
            <input type="password" placeholder="Password(at least 8 numbers)" />
          </div>
          <button>Submit</button>
        </form>
        <p className="mt-5 text-sm text-purple-800 text-center">
          Already have an account?{" "}
          <a
            href="#login"
            className="text-purple-950 font-semibold underline underline-offset-2 hover:text-purple-700"
          >
            Login
          </a>
        </p>
      </div>
    </main>
  );
}
