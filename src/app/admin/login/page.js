export default function Page() {
  return <main className="adminLogin"><form><h1>Administrator login</h1><p>Secure authentication foundation</p><label>Email<input type="email" name="email" required /></label><label>Password<input type="password" name="password" required /></label><button className="buttonPrimary" type="submit">Sign in</button></form></main>;
}
