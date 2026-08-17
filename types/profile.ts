export type ProfileImage = {
  src: string
  alt: string
}

export type Profile = {
  name: string
  englishName: string
  title: string
  location: string
  coreTechnologies: string[]
  githubUrl: string
  image?: ProfileImage
  introduction?: string[]
}
