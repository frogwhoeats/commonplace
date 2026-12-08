type ImageType = {
	low: string,
	medium: string,
	high: string
}

type SocialType = {
	instagram: string,
	twitter: string,
	youtube: string,
	github: string
}

type User = {
	user_id: string,
	name: string,
	avatar: ImageType,
	email: string,
	password: string,
	bg_img: ImageType,
	social: SocialType
}

type Blog = {
	user_id: string,
	title: string,
	bg_img: ImageType,
	body: string,
	like_count: number,
	dislike_count: number,
	reading_level: infant | child | teen | adult | old | american
}
