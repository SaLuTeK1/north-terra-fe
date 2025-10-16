import { apiService } from '@/services/api.service'

import { urls } from '@/configs/urls'
import { ITalk } from '@/shared/interfaces/lets-talk.interface'
import { IRes } from '@/shared/types/responce.type'

const contactsService = {
        create: (payload: ITalk): IRes<void> => apiService.post(urls.contacts.base, payload)
}

export { contactsService }
