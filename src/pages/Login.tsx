import Footer from "../components/Atoms/Footer";
import LoginForm from "../components/molecules/login/LoginForm";
import { useLogin } from "../hooks/useLogin";
import portada from '../img/FISI.jpg'

interface LoginProps {
}

const Login: React.FC<LoginProps> = () => {
  const {
    userInput,
    password,
    rememberMe,
    setUserInput,
    setPassword,
    setRememberMe,
    disableCopyPaste,
    handleSubmit,
  } = useLogin();

  return (
    <div className="h-screen flex flex-row">
      <img src={portada} alt="portada" className="w-1/2 hidden md:block" />
      <div className="flex flex-col w-full">
        <LoginForm
          userInput={userInput}
          password={password}
          rememberMe={rememberMe}
          setUserInput={setUserInput}
          setPassword={setPassword}
          setRememberMe={setRememberMe}
          disableCopyPaste={disableCopyPaste}
          onSubmit={handleSubmit}
        />
        <Footer />
      </div>
    </div>
  );
};

export default Login;
