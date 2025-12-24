import { CredentialResponse, GoogleLogin } from '@react-oauth/google';
import { axiosInstance } from '../axiosInstance';

const handleLoginSuccess = async (response: CredentialResponse) => {
  const idToken = response.credential;

  try {
    const res = await axiosInstance.post('/auth/google', {
        token: idToken
    })

    // Store your app's JWT in localStorage or cookies
    localStorage.setItem('token', res.data.accessToken);
    console.log('Backend verified user:', res.data.user);
  } catch (err) {
    console.error('Backend verification failed', err);
  }
};
export default function Login() {
  return (
    <GoogleLogin
      onSuccess={handleLoginSuccess}
      onError={() => {
        console.log('Login Failed');
      }}
    />
  );
}
