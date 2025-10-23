'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '../ui'
import { ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

// TẠO QUY TẮC (Schema) bằng Zod
const loginSchema = z
  .object({
    email: z.string().min(1, 'Email không được để trống').email('Email sai format'),
    password: z
      .string()
      .min(1, 'Mật khẩu không được để trống')
      .min(8, 'Mật khẩu phải ≥ 8 ký tự')
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/, 'Phải có: 1 chữ hoa + 1 chữ thường + 1 số'),
    confirmPassword: z.string()
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Mật khẩu xác nhận không khớp',
    path: ['confirmPassword']
  })

type UserProfileFormData = z.infer<typeof loginSchema> & {
  rememberMe: boolean
  toggleSwitch: boolean
  radioOption: '1' | '2' | '3'
  dropdownOption: string
}

export default function UserProfileForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    clearErrors
  } = useForm<UserProfileFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    defaultValues: {
      rememberMe: false,
      toggleSwitch: false,
      radioOption: '2',
      dropdownOption: 'Dropdown option' // ✅ Mặc định option đầu tiên
    }
  })

  const radioOption = watch('radioOption')
  const dropdownOption = watch('dropdownOption')

  const onSubmit = (data: UserProfileFormData) => {
    console.log('Data gửi đi:', data)
    console.log('Radio selected:', data.radioOption)
    console.log('Dropdown selected:', data.dropdownOption)
    console.log('Remember me:', data.rememberMe ? 'BẬT' : 'TẮT')
    console.log('Toggle switch:', data.toggleSwitch ? 'BẬT' : 'TẮT')
  }

  const dropdownOptions = ['Dropdown option', 'Dropdown option 1', 'Dropdown option 2']

  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const handleDropdownSelect = (option: string) => {
    setValue('dropdownOption', option)
    clearErrors('dropdownOption')
    setIsDropdownOpen(false)
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div style={{ maxWidth: '520px', margin: '50px auto', padding: '20px' }}>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* INPUT EMAIL */}
        <div className="mb-6">
          <label htmlFor="" className="text-sm">
            Email
          </label>
          <input
            {...register('email')}
            placeholder="Enter email"
            className={`w-full p-2.5 rounded-md ${errors.email ? 'border-2 border-red-500' : 'border-[1px] border-[#ccc]'}`}
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
        </div>

        {/* INPUT PASSWORD */}
        <div className="mb-6">
          <label htmlFor="" className="text-sm">
            Password
          </label>
          <input
            type="password"
            {...register('password')}
            placeholder="********"
            className={`w-full p-2.5 rounded-md ${errors.password ? 'border-2 border-red-500' : 'border-[1px] border-[#ccc]'}`}
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
        </div>

        {/* INPUT CONFIRM PASSWORD */}
        <div className="mb-6">
          <label htmlFor="" className="text-sm">
            Confirm Password
          </label>
          <input
            type="password"
            {...register('confirmPassword')}
            placeholder="********"
            className={`w-full p-2.5 rounded-md ${errors.confirmPassword ? 'border-2 border-red-500' : 'border-[1px] border-[#ccc]'}`}
          />
          {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>}
        </div>

        {/* CHECKBOX REMEMBER ME */}
        <div className="mb-8 flex items-center">
          <div className="relative">
            <input id="rememberMeCheckbox" type="checkbox" className="sr-only peer" {...register('rememberMe')} />
            <div className="w-5 h-5 bg-white border-2 border-gray-300 rounded-md peer-checked:border-blue-500 peer-checked:bg-blue-500 peer-focus:ring-2 peer-focus:ring-blue-300 transition-all duration-200 flex items-center justify-center">
              <svg
                className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
          <label htmlFor="rememberMeCheckbox" className="ml-3 text-sm cursor-pointer select-none">
            Remember me
          </label>
        </div>

        {/* TOGGLE SWITCH */}
        <div className="mb-8 flex items-center">
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" id="toggleSwitch" className="sr-only peer" {...register('toggleSwitch')} />
            <div className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
          </label>
          <label htmlFor="toggleSwitch" className={`ml-3 text-sm cursor-pointer select-none font-semibold`}>
            {watch('toggleSwitch') ? 'On' : 'Off'}
          </label>
        </div>

        {/* RADIO GROUP */}
        <div className="mb-8">
          <label className="block text-sm font-medium mb-4">Select an option</label>
          <div className="space-y-3">
            {[
              { id: '1', value: '1', label: 'Radio selection 1' },
              { id: '2', value: '2', label: 'Radio selection 2' },
              { id: '3', value: '3', label: 'Radio selection 3' }
            ].map((option) => (
              <div
                key={option.id}
                className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-50 group`}
              >
                <input
                  id={option.id}
                  type="radio"
                  value={option.value}
                  className="sr-only peer"
                  {...register('radioOption')}
                />
                <div className="relative flex-shrink-0">
                  <div className="w-5 h-5 bg-white border-2 border-gray-300 rounded-full group-hover:border-blue-400 transition-all duration-200 peer-checked:border-blue-500"></div>
                  {radioOption === option.value && (
                    <div className="absolute inset-1 bg-blue-600 rounded-full scale-75 transition-transform duration-200"></div>
                  )}
                </div>
                <label
                  htmlFor={option.id}
                  className={`text-sm font-medium cursor-pointer transition-colors select-none text-gray-900 group-hover:text-gray-800`}
                >
                  {option.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* DROPDOWN MENU - FIXED */}
        <div className="mb-8">
          <label className="block text-sm font-medium mb-4">Dropdown title</label>
          <div className="relative w-full" ref={dropdownRef}>
            {/* Dropdown Button */}
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className={`w-full px-4 py-2.5 text-sm font-medium text-gray-900 bg-white border rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 flex items-center justify-between min-h-[52px] ${
                errors.dropdownOption ? 'border-2 border-red-500' : 'border-[1px] border-[#ccc]'
              }`}
            >
              <span>{dropdownOption}</span>
              <ChevronDown
                className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
                strokeWidth={2.5}
              />
            </button>

            {/* Error message */}
            {errors.dropdownOption && <p className="text-red-500 text-sm mt-1">{errors.dropdownOption.message}</p>}

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 max-h-60 overflow-hidden">
                <div className="py-1">
                  {dropdownOptions.map((option, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleDropdownSelect(option)}
                      className={`flex items-center w-full px-4 py-3 text-sm font-medium transition-all duration-200 ${
                        dropdownOption === option ? 'bg-blue-600 text-white' : 'text-gray-900 hover:bg-blue-100'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* NÚT cancel và submit */}
        <div className="flex justify-between">
          <Button variant={'btn1'} size={'xl'}>
            Cancel
          </Button>
          <Button type="submit" variant={'btn2'} size={'xl'}>
            Next
          </Button>
        </div>
      </form>
    </div>
  )
}
