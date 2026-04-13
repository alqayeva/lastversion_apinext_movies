export interface Studio {
  id: number;
  title: string;
}

export interface Genre {
  id: number;
  title: string;
}

export interface MovieImage {
  id: number;
  image: string;
}

export interface Movie {
  id: number;
  title: string;
  imdb: number;
  duration: number;
  release: string;
  studio: Studio;
  genres: Genre[];
  movie_images: MovieImage[];
}