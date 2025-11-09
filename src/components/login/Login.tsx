import entropy from '@/assets/img/logo_negativo.png';
import { useNavigate } from 'react-router';
import { useEffect, useState } from 'react';
import { auth, getUserInfo } from '@/api/api';
import { getToken, setToken, setUserInfo, getUserInfo as getUserInfoLocal } from '@/api/service/tokenservice';
import { Button, TextField } from '@/lib/mui';
import { CircularProgress } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { useToast } from '@/context/hooks/customhooks';

const Login = () => {
  const navigate = useNavigate()
  const [loginState, setLoginState] = useState({ username: '', password: '' })
  const { toast } = useToast();
  const authMutation = useMutation({
    mutationFn: (loginState: { username: string; password: string }) => auth('login', { ...loginState, lang: 'en' }),
    onSuccess: async (data) => {
      if (data.data) {
        setToken(data.data.token);
        const { data: userInfo } = await getUserInfo();
        setUserInfo(userInfo);
        const defaultDashboardId = JSON.parse(userInfo.data).defaultDashboard;
        navigate(`/dashboard/${defaultDashboardId}`);
      }
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: "❌ Login failed: " + error.message,
        variant: 'error',
        destructive: true,
        duration: 3000,
      })
    },
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginState((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    if (!loginState.username.trim() || !loginState.password.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter both username and password',
        variant: 'error',
        destructive: true,
        duration: 3000,
      })
      return;
    }
    authMutation.mutate(loginState);
  }

  useEffect(() => {
    // login guard
    const loginGuard = () => {
      const token = getToken();
      const userInfo = getUserInfoLocal();
      if (token && userInfo) {
        const defaultDashboardId = JSON.parse(userInfo.data).defaultDashboard;
        navigate(`/dashboard/${defaultDashboardId}`);
      }
    }
    loginGuard();
  }, [])

  return (
    <div id="login" className="flex flex-col mx-auto p-4 justify-center items-center">
      <div className="text-center mb-5">
        <p className="text-md font-bold mb-2">LOCALHOST</p>
        <p className="text-md font-semibold mb-2">by</p>
        <img
          src={entropy}
          alt="Entropy Logo"
          className="mx-auto h-[80px] w-[380px]"
        />
        <p className="text-sm font-bold">smart-world - vx.x.x</p>
      </div>

      <form onSubmit={handleSubmit} className="contents">
        <div className='flex flex-col gap-2 mb-9'>
          <TextField
            name='username'
            id="username-field"
            placeholder="Username"
            value={loginState.username}
            className='w-[400px]'
            onChange={handleInputChange}
            autoComplete="username"
          />
          <TextField
            name='password'
            id="password-field"
            placeholder="Password"
            type="password"
            sx={{ width: '400px' }}
            value={loginState.password}
            onChange={handleInputChange}
            autoComplete="current-password"
          />
        </div>
        <Button
          type='submit'
          className="w-[300px]"
        >
          {authMutation.isPending ? <>
            <CircularProgress
              size={20}
              color="inherit"
              sx={{ mr: 1 }}
            />
            Logging in...
          </> : 'Login'}
        </Button>
      </form>
    </div>
  )
}

export default Login