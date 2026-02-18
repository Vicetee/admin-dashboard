import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";
import SignInForm from "../../components/auth/SignInForm";

export default function SignIn() {
  return (
    <>
      <PageMeta
        title="SignIn Dashboard | Vicetee Admin Dashboard"
        description="This is SignIn Tables Dashboard page for Vicetee"
      />
      <AuthLayout>
        <SignInForm />
      </AuthLayout>
    </>
  );
}
