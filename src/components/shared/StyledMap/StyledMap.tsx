'use client'
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api'
import { useMemo } from 'react'

// 👇 JSON стилю (з Snazzy Maps)
const mapStyle = [
	{
		"featureType": "poi.attraction",
		"elementType": "labels",
		"stylers": [
			{
				"visibility": "off"
			}
		]
	},
	{
		"featureType": "poi.business",
		"elementType": "labels",
		"stylers": [
			{
				"visibility": "off"
			}
		]
	},
	{
		"featureType": "poi.government",
		"elementType": "labels",
		"stylers": [
			{
				"visibility": "off"
			}
		]
	},
	{
		"featureType": "poi.medical",
		"elementType": "labels",
		"stylers": [
			{
				"visibility": "off"
			}
		]
	},
	{
		"featureType": "poi.park",
		"elementType": "labels",
		"stylers": [
			{
				"visibility": "off"
			}
		]
	},
	{
		"featureType": "poi.place_of_worship",
		"elementType": "labels",
		"stylers": [
			{
				"visibility": "off"
			}
		]
	},
	{
		"featureType": "poi.school",
		"elementType": "labels",
		"stylers": [
			{
				"visibility": "off"
			}
		]
	},
	{
		"featureType": "poi.sports_complex",
		"elementType": "labels",
		"stylers": [
			{
				"visibility": "off"
			}
		]
	}
]

export default function StyledMap() {
	const { isLoaded } = useJsApiLoader({
		id: 'google-map-script',
		googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
	})

	const center = useMemo(() => ({ lat: 43.8135744, lng: -79.49491829999999 }
	), [])
	const options = useMemo(
		() => ({
			styles: mapStyle,
			disableDefaultUI: true,
			zoomControl: true,
		}),
		[]
	)

	if (!isLoaded) return null

	return (
		<GoogleMap
			mapContainerStyle={{ width: '100%', height: '100%' }}
			center={center}
			zoom={12}
			options={options}
		>
			<Marker position={center} />
		</GoogleMap>
	)
}
