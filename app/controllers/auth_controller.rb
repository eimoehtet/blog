class AuthController < ApplicationController
  # POST /auth/login
  def login
    @user = User.find_by(email: params[:email])

    if @user&.authenticate(params[:password])
  token = JWT.encode({ user_id: @user.id, exp: 24.hours.from_now.to_i }, Rails.application.credentials.secret_key_base)
      render json: { token: token, user: @user }, status: :ok
    else
      render json: { error: 'Invalid email or password' }, status: :unauthorized
    end
  end
end