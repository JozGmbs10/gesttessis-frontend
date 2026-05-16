// components/Toaster.tsx
import { Toaster } from 'react-hot-toast';

const alertStyles = {
  success: '!bg-green-50 !text-green-600',
  warning: '!bg-yellow-50 !text-yellow-600',
  error: '!bg-red-50 !text-red-600',
  info: '!bg-blue-50 !text-blue-600',
  loading: '!bg-stone-50 !text-stone-600',
};

const iconPaths = {
  success: 'M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z',
  warning: 'M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z',
  error: 'M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z',
  info: 'm2.25,12c0,-5.38 4.37,-9.75 9.75,-9.75s9.75,4.37 9.75,9.75s-4.37,9.75 -9.75,9.75s-9.75,-4.36 -9.75,-9.75zm8.71,-1.44c1.14,-0.58 2.43,0.46 2.12,1.7l-0.71,2.84l0.04,-0.02a0.75,0.75 0 0 1 0.67,1.34l-0.04,0.02c-1.14,0.58 -2.43,-0.46 -2.12,-1.7l0.71,-2.84l-0.04,0.02a0.75,0.75 0 1 1 -0.67,-1.34l0.04,-0.02zm1.04,-1.56a0.75,0.75 0 1 0 0,-1.5a0.75,0.75 0 0 0 0,1.5z',
  loadingP1: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z',
  loadingP2: 'M12 2a10 10 0 0 1 10 10h-2a8 8 0 0 0-8-8V2z',
};

export const CustomToaster = () => {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        style: {
          padding: '12px',
          fontSize: '0.90rem',
          // lineHeight: '1.5rem',
        },
        success: {
          duration: 3000,
          className: `${alertStyles.success}`,
          iconTheme: {
            primary: '#34D399',
            secondary: 'white',
          },
        },
        error: {
          duration: 3000,
          className: `${alertStyles.error}`,
          iconTheme: {
            primary: '#EF4444',
            secondary: 'white',
          },
        },
        blank: {
          duration: 3000,
          className: `${alertStyles.info}`,
          iconTheme: {
            primary: '#3B82F6',
            secondary: 'white',
          },
          icon:
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="h-6 w-6"
            >
              <path fillRule="evenodd" d={iconPaths.info} clipRule="evenodd" />
            </svg>,
        },
        loading: {
          icon: <svg
            className="w-6 h-6 animate-spin text-stone-600"
            viewBox="0 0 24 24"
          >
            <path d={iconPaths.loadingP1} opacity="0.3" />
            <path d={iconPaths.loadingP2} />
          </svg>,
        }
      }}
    />
  );
};
