import { request } from '@/utils/api'

export const useTestDriveApi = () => {
  const fetchTestDrives = ({ page = 1, perPage = 10 } = {}) => request(`/test-drives?${new URLSearchParams({ page, perPage })}`)

  return { fetchTestDrives }
}
