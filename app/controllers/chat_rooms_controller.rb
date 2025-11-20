class ChatRoomsController < ApplicationController
  def index
    render json: ChatRoom.all
  end

  def create
    room = ChatRoom.create!(name: params[:name])
    render json: room
  end
end