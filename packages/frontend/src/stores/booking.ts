import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled'

export interface Booking {
  id: string
  nailArtistId: string
  nailArtistName: string
  nailStyleId: string
  nailStyleName: string
  duration: number
  appointmentDate: string
  appointmentTime: string
  address: string
  addressDetail: string
  referenceImage: string
  colorHex: string
  colorName: string
  accessories: string[]
  notes: string
  totalPrice: number
  status: BookingStatus
  createdAt: string
  canModify: boolean
}

export const useBookingStore = defineStore('booking', () => {
  const bookings = ref<Booking[]>([])

  function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  function formatDate(dateStr: string, timeStr: string): Date {
    return new Date(`${dateStr}T${timeStr}`)
  }

  function canModifyBooking(dateStr: string, timeStr: string): boolean {
    const bookingDate = formatDate(dateStr, timeStr)
    const now = new Date()
    const diffHours = (bookingDate.getTime() - now.getTime()) / (1000 * 60 * 60)
    return diffHours > 12
  }

  function addBooking(bookingData: Partial<Booking> & { nailArtistId: string; appointmentDate: string; appointmentTime: string; address: string }): Booking {
    const id = generateId()
    const booking: Booking = {
      id,
      nailArtistId: bookingData.nailArtistId || '',
      nailArtistName: bookingData.nailArtistName || '',
      nailStyleId: bookingData.nailStyleId || '',
      nailStyleName: bookingData.nailStyleName || '',
      duration: bookingData.duration || 60,
      appointmentDate: bookingData.appointmentDate,
      appointmentTime: bookingData.appointmentTime,
      address: bookingData.address,
      addressDetail: bookingData.addressDetail || '',
      referenceImage: bookingData.referenceImage || '',
      colorHex: bookingData.colorHex || '',
      colorName: bookingData.colorName || '',
      accessories: bookingData.accessories || [],
      notes: bookingData.notes || '',
      totalPrice: bookingData.totalPrice || 0,
      status: 'pending',
      createdAt: new Date().toISOString(),
      canModify: canModifyBooking(bookingData.appointmentDate, bookingData.appointmentTime),
    }
    
    bookings.value.unshift(booking)
    saveToLocalStorage()
    return booking
  }

  function updateBooking(id: string, updates: Partial<Booking>) {
    const index = bookings.value.findIndex(b => b.id === id)
    if (index > -1) {
      bookings.value[index] = { ...bookings.value[index], ...updates }
      saveToLocalStorage()
    }
  }

  function cancelBooking(id: string) {
    const index = bookings.value.findIndex(b => b.id === id)
    if (index > -1) {
      bookings.value[index].status = 'cancelled'
      saveToLocalStorage()
    }
  }

  function getBookingsByStatus(status?: BookingStatus) {
    if (!status) return bookings.value
    return bookings.value.filter(b => b.status === status)
  }

  function getBookingById(id: string) {
    return bookings.value.find(b => b.id === id)
  }

  function saveToLocalStorage() {
    try {
      localStorage.setItem('nail_bookings', JSON.stringify(bookings.value))
    } catch (e) {
      console.error('Failed to save bookings to localStorage:', e)
    }
  }

  function loadFromLocalStorage() {
    try {
      const stored = localStorage.getItem('nail_bookings')
      if (stored) {
        bookings.value = JSON.parse(stored)
        bookings.value.forEach(booking => {
          booking.canModify = canModifyBooking(booking.appointmentDate, booking.appointmentTime)
        })
      }
    } catch (e) {
      console.error('Failed to load bookings from localStorage:', e)
    }
  }

  const pendingBookings = computed(() => bookings.value.filter(b => b.status === 'pending'))
  const confirmedBookings = computed(() => bookings.value.filter(b => b.status === 'confirmed'))
  const completedBookings = computed(() => bookings.value.filter(b => b.status === 'completed'))
  const cancelledBookings = computed(() => bookings.value.filter(b => b.status === 'cancelled'))

  const stats = computed(() => ({
    total: bookings.value.length,
    pending: pendingBookings.value.length,
    confirmed: confirmedBookings.value.length,
    completed: completedBookings.value.length,
  }))

  return {
    bookings,
    pendingBookings,
    confirmedBookings,
    completedBookings,
    cancelledBookings,
    stats,
    addBooking,
    updateBooking,
    cancelBooking,
    getBookingsByStatus,
    getBookingById,
    loadFromLocalStorage,
    canModifyBooking,
  }
})
