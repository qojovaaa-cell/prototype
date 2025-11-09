import AppButton from './AppButton'
import { Button, TextField as TField } from '@/lib/mui'
const TestComponents = () => {
  return (
    <div>
      <div className='mb-4 flex flex-col gap-2'>
        Buttons
        <AppButton>
          App Button Red
        </AppButton>
        <Button>
          Text App Button
        </Button>
      </div>
      <div className='mb-4 flex flex-col gap-2'>
        Text Fields
        <TField placeholder='Enter Text' />
      </div>
    </div>
  )
}

export default TestComponents