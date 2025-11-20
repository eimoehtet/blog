Rails.application.routes.draw do
  
  mount ActionCable.server => '/cable'
  #Authentication route
  post 'auth/login', to: 'auth#login'
    # Defines the root path route ("/")
  root "articles#index"
  get 'articles/get_articles_by_category', to: 'articles#get_articles_by_category'
  get 'articles/search', to: 'articles#search'
  get 'articles/sort', to: 'articles#sort'

  get 'categories/index', to: 'categories#index'
  post 'categories', to: 'categories#create'
  get 'categories/search', to: 'categories#search'
  get 'categories/sort', to: 'categories#sort'

  resources :users
  resources :categories
  resources :articles
  resources :chat_rooms, only: [:index, :create]
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check
 


end
