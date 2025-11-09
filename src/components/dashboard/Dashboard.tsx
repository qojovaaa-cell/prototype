import Header from '@/components/header/Header'
import Navigation from '@/components/navigation/Navigation'
import MainDashboard from '@/components/main/MainDashboard'
import { DrawerProvider } from '@/context/DrawerProvider'
import { useNavigate, useParams } from 'react-router'
import { getToken } from '@/api/service/tokenservice'
import { useEffect, useState } from 'react'
import { fetchWidget } from '@/api/api'
import PageLoader from '@/context/PageLoader'
import { useQuery } from '@tanstack/react-query'
import { useToast } from '@/context/hooks/customhooks'

const Dashboard = () => {
  const { toast } = useToast();
  const navigate = useNavigate()
  const token = getToken();
  const param = useParams();
  const { data: widget, isLoading, isError, error } = useQuery<any[]>({
    queryKey: ['widget'],
    queryFn: async () => {
      const dashboardId = Number(param.id);
      const { data } = await fetchWidget(dashboardId);
      return data;
    },
    retry: 1,
  });

  useEffect(() => {
    if (isError) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to load widget data.',
        variant: 'error',
        destructive: true,
        duration: 3000,
      });
    }

    if (token === null) {
      navigate('/');
    }
  }, [navigate, token, param.id, isError]);

  if (isLoading) return <PageLoader open={isLoading} />;
  return (
    <DrawerProvider>
      <Header />
      <Navigation />
      <MainDashboard widget={widget} id={param.id || '1'} />
    </DrawerProvider>
  )
}

export default Dashboard