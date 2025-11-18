class ApplicationController < ActionController::API
  # Helper method to access current_user
  def current_user
    @current_user
  end
  before_action :authorize_request

  private

  def authorize_request
    header = request.headers['Authorization']
    header = header.split(' ').last if header
    decoded = JsonWebToken.decode(header)
    @current_user = User.find(decoded[:user_id]) if decoded
  rescue ActiveRecord::RecordNotFound, JWT::DecodeError
    render json: { error: 'Unauthorized' }, status: :unauthorized
  end

  include CanCan::ControllerAdditions
  rescue_from CanCan::AccessDenied do |e|
    render json: { error: e.message }, status: :forbidden
  end

end