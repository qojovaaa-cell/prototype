import { useQuery } from '@tanstack/react-query'
import React from 'react'

const Settings = () => {
  const query = useQuery({
    queryKey: ["alerts"],
    queryFn: async () => { }
  });
  return (
    <div>Settings</div>
  )
}

export default Settings