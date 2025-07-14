import { GoogleMap, LoadScript } from '@react-google-maps/api'

const containerStyle = {
	width: '100%',
	height: '400px'
}

const center = {
	lat: 48.3794,
	lng: 31.1656
}

const mapStyles = [
	{
		featureType: 'all',
		elementType: 'geometry.fill',
		stylers: [{ weight: '2.00' }]
	},
	{
		featureType: 'all',
		elementType: 'geometry.stroke',
		stylers: [{ color: '#9c9c9c' }]
	},
	{
		featureType: 'all',
		elementType: 'labels.text',
		stylers: [{ visibility: 'on' }]
	},
	{
		featureType: 'landscape',
		elementType: 'all',
		stylers: [{ color: '#f2f2f2' }]
	},
	{
		featureType: 'road',
		elementType: 'all',
		stylers: [{ saturation: -100 }, { lightness: 45 }]
	},
	{
		featureType: 'water',
		elementType: 'all',
		stylers: [{ color: '#46bcec' }, { visibility: 'on' }]
	}
]

const MyCustomMap = () => {
	return (
		<LoadScript googleMapsApiKey="YOUR_API_KEY">
			<GoogleMap
				mapContainerStyle={containerStyle}
				center={center}
				zoom={10}
				options={{
					styles: mapStyles,
					disableDefaultUI: true,
				}}
			/>
		</LoadScript>
	)
}

export default MyCustomMap
